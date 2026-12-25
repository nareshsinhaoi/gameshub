<?php
/**
 * email_helper.php — Shared Brevo (Sendinblue) email + SMS helpers.
 * All sender / replyTo values are passed in by the caller.
 */

function get_sendinblue_api_key()
{
    static $key = null;
    static $loaded = false;

    if ($loaded) {
        return $key;
    }
    $loaded = true;

    $key = getenv('SENDINBLUE_API_KEY');
    if ($key !== false && trim($key) !== '') {
        $key = trim($key);
        return $key;
    }

    if (isset($_ENV['SENDINBLUE_API_KEY']) && trim($_ENV['SENDINBLUE_API_KEY']) !== '') {
        $key = trim($_ENV['SENDINBLUE_API_KEY']);
        return $key;
    }

    if (isset($_SERVER['SENDINBLUE_API_KEY']) && trim($_SERVER['SENDINBLUE_API_KEY']) !== '') {
        $key = trim($_SERVER['SENDINBLUE_API_KEY']);
        return $key;
    }
    $envFile = '.env';
    if (is_readable($envFile)) {
        $env = parse_ini_file($envFile, false, INI_SCANNER_RAW);
        if (isset($env['SENDINBLUE_API_KEY']) && trim($env['SENDINBLUE_API_KEY']) !== '') {
            $key = trim($env['SENDINBLUE_API_KEY']);
            return $key;
        }
    }
    $key = null;
    return null;
}

function sendemail($inputData)
{
    // -----------------------------------------------------------
    // API KEY — load from env or config file, never commit in git
    // -----------------------------------------------------------
    #$sendinBlueKey = getenv('BREVO_API_KEY');
    #if (!$sendinBlueKey || $sendinBlueKey === '') {
    #    // Fallback for local/dev only — remove in production
    #    $sendinBlueKey = '';
    #}
	
	$sendinBlueKey = get_sendinblue_api_key();
    if ($sendinBlueKey === null) {
        log_message('error', 'BREVO_API_KEY is not configured');
        return false;
    }

    // -----------------------------------------------------------
    // Required: recipient email + subject + message
    // -----------------------------------------------------------
    $email   = isset($inputData['email']) ? trim($inputData['email']) : '';
    $name    = isset($inputData['name']) && trim($inputData['name']) !== '' ? trim($inputData['name']) : null;
    $message = isset($inputData['message']) ? trim($inputData['message']) : '';
    $subject = isset($inputData['subject']) ? trim($inputData['subject']) : '';

    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return false;
    }
    if ($subject === '' || $message === '') {
        return false;
    }

    // -----------------------------------------------------------
    // Sender — passed in by caller; falls back to config defaults
    // -----------------------------------------------------------
    $senderEmail = isset($inputData['sender']['email']) ? trim($inputData['sender']['email']) : 'mr.naresh.sinha@gmail.com';
    $senderName  = isset($inputData['sender']['name'])  ? trim($inputData['sender']['name'])  : 'Naresh Sinha';

    if (!filter_var($senderEmail, FILTER_VALIDATE_EMAIL)) {
        return false;
    }

    // -----------------------------------------------------------
    // Build "to"
    // -----------------------------------------------------------
    $toData = ['email' => $email];
    if ($name !== null) {
        $toData['name'] = $name;
    }

    // -----------------------------------------------------------
    // Build payload
    // -----------------------------------------------------------
    $data = [
        'sender'      => ['email' => $senderEmail, 'name' => $senderName],
        'to'          => [$toData],
        'subject'     => $subject,
        'htmlContent' => $message,
    ];

    // Optional: replyTo
    if (!empty($inputData['replyTo']) && is_array($inputData['replyTo'])) {
        $rEmail = trim($inputData['replyTo']['email'] ?? '');
        $rName  = trim($inputData['replyTo']['name']  ?? '');
        if ($rEmail !== '' && filter_var($rEmail, FILTER_VALIDATE_EMAIL)) {
            $data['replyTo'] = ['email' => $rEmail];
            if ($rName !== '') {
                $data['replyTo']['name'] = $rName;
            }
        }
    }

    // Optional: tags
    if (!empty($inputData['tags']) && is_array($inputData['tags'])) {
        $data['tags'] = array_values(array_filter(array_map('strval', $inputData['tags'])));
    }

    // Optional: plain-text fallback
    if (!empty($inputData['textContent'])) {
        $data['textContent'] = (string)$inputData['textContent'];
    }

    // -----------------------------------------------------------
    // Send via Brevo API
    // -----------------------------------------------------------
    $ch = curl_init('https://api.brevo.com/v3/smtp/email');
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_HTTPHEADER     => [
            'accept: application/json',
            'content-type: application/json',
            'api-key: ' . $sendinBlueKey,
        ],
        CURLOPT_POSTFIELDS     => json_encode($data),
    ]);

    $result   = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr  = curl_error($ch);
    curl_close($ch);

    if ($curlErr) {
        error_log('Brevo curl error: ' . $curlErr);
        return false;
    }

    if ($httpCode < 200 || $httpCode >= 300) {
        error_log('Brevo HTTP ' . $httpCode . ': ' . $result);
        return false;
    }

    $response = json_decode($result, true);
    return !empty($response['messageId']);
}

/**
 * sendSms() — kept for compatibility. Update sender/recipient as needed.
 */
 
function sendSms()
{
	$sendinBlueKey = get_sendinblue_api_key(); 
    #$sendinBlueKey = getenv('BREVO_API_KEY');
    #if (!$sendinBlueKey || $sendinBlueKey === '') {
    #    $sendinBlueKey = '';
    #}

    $data = [
        'sender'           => 'MyShop',
        'recipient'        => '918882331336',
        'content'          => 'Enter this code: CAAA08 to validate your account',
        'type'             => 'transactional',
        'tag'              => 'tag1',
        'webUrl'           => 'https://modulelabs.in/?s=100lyyx1',
        'unicodeEnabled'   => true,
        'organisationPrefix' => 'MyCompany',
    ];

    $ch = curl_init('https://api.brevo.com/v3/transactionalSMS/send');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($data),
        CURLOPT_HTTPHEADER     => [
            'Accept: application/json',
            'Api-Key: ' . $sendinBlueKey,
            'Content-Type: application/json',
        ],
    ]);

    $result = curl_exec($ch);
    if (curl_errno($ch)) {
        error_log('Brevo SMS curl error: ' . curl_error($ch));
    }
    curl_close($ch);

    $response = json_decode($result, true);
    return !empty($response['messageId']);
}