<?php
// feedback.php — Sends feedback email + thank-you email via email_helper.php
header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/email_helper.php';

// ---------------------------------------------------------------
// SENDER CONFIG — must be a Brevo-verified sender on your own domain
// ---------------------------------------------------------------
$SENDER_NAME  = 'Module Labs';
$SENDER_EMAIL = 'info@modulelabs.in';

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request body']);
    exit;
}

$name    = trim($data['name'] ?? '');
$email   = trim($data['email'] ?? '');
$type    = trim($data['type'] ?? '');
$rating  = trim($data['rating'] ?? '');
$message = trim($data['message'] ?? '');
$website = trim($data['website'] ?? '');

if ($website !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

if ($type === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Feedback type and message are required']);
    exit;
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid email address']);
    exit;
}
if (strlen($name) > 80 || strlen($email) > 120 || strlen($type) > 60 || strlen($message) > 2000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Input too long']);
    exit;
}

$name = str_replace(["\r", "\n"], ' ', $name);

$safeType    = htmlspecialchars($type, ENT_QUOTES, 'UTF-8');
$safeName    = htmlspecialchars($name !== '' ? $name : 'Anonymous', ENT_QUOTES, 'UTF-8');
$safeEmail   = htmlspecialchars($email !== '' ? $email : 'Not provided', ENT_QUOTES, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

$ratingInt = (int)$rating;
if ($ratingInt >= 1 && $ratingInt <= 5) {
    $starsHtml = '<span style="color:#ffd400;font-size:20px;letter-spacing:2px;">'
        . str_repeat('★', $ratingInt) . str_repeat('☆', 5 - $ratingInt)
        . '</span> <span style="color:#c9a39a;font-size:13px;">(' . $ratingInt . '/5)</span>';
} else {
    $starsHtml = '<span style="color:#9a6f66;font-size:14px;">Not rated</span>';
}

// ---------- Admin email ----------
$adminHtml = '
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>New Feedback Received</title></head>
<body style="margin:0;padding:0;background:#0a0000;font-family:Arial,Helvetica,sans-serif;color:#fff4e8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#0a0000;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#140606;border:1px solid rgba(255,45,45,.35);border-radius:16px;overflow:hidden;">
<tr><td style="background:linear-gradient(90deg,#ff2d2d,#ff6a00,#ffd400);padding:22px 24px;text-align:center;">
<h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:1px;text-transform:uppercase;color:#1a0000;">💬 New Feedback Received</h1>
</td></tr>
<tr><td style="padding:26px 24px;">
<p style="margin:0 0 18px;font-size:15px;color:#c9a39a;">A new feedback submission was received through GameHub.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#1a0808;border:1px solid rgba(255,45,45,.25);border-radius:12px;padding:18px;margin-bottom:18px;">
<tr><td style="padding:6px 0;font-size:14px;"><strong style="color:#ff2d2d;display:inline-block;width:90px;">Type:</strong> <span style="color:#fff4e8;">' . $safeType . '</span></td></tr>
<tr><td style="padding:6px 0;font-size:14px;"><strong style="color:#ff2d2d;display:inline-block;width:90px;">Rating:</strong> ' . $starsHtml . '</td></tr>
<tr><td style="padding:6px 0;font-size:14px;"><strong style="color:#ff2d2d;display:inline-block;width:90px;">Name:</strong> <span style="color:#fff4e8;">' . $safeName . '</span></td></tr>
<tr><td style="padding:6px 0;font-size:14px;"><strong style="color:#ff2d2d;display:inline-block;width:90px;">Email:</strong> <span style="color:#ffd400;">' . $safeEmail . '</span></td></tr>
</table>
<div style="background:#1a0808;border:1px solid rgba(255,212,0,.25);border-radius:12px;padding:18px;">
<p style="margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#ffd400;">Message</p>
<div style="font-size:15px;line-height:1.65;color:#e2d5c8;">' . $safeMessage . '</div>
</div>
</td></tr>
<tr><td style="background:#0a0000;padding:14px 24px;text-align:center;font-size:12px;color:#9a6f66;border-top:1px solid rgba(255,45,45,.2);">© ' . date('Y') . ' GameHub · <a href="https://gamehub.modulelabs.in/" style="color:#ffd400;text-decoration:none;">gamehub.modulelabs.in</a></td></tr>
</table></td></tr></table></body></html>';

$adminSent = sendemail([
    'sender'      => ['email' => $SENDER_EMAIL, 'name' => $SENDER_NAME],
    'email'       => 'info@modulelabs.in',
    'name'        => 'GameHub Team',
    'subject'     => '[GameHub Feedback] ' . $type,
    'message'     => $adminHtml,
    'replyTo'     => $email !== '' ? ['email' => $email, 'name' => $name !== '' ? $name : $email] : null,
    'tags'        => ['feedback-form', 'gamehub'],
    'textContent' => "Type: $type\nRating: $rating/5\nName: " . ($name ?: 'Anonymous') . "\nEmail: " . ($email ?: 'Not provided') . "\n\n$message",
]);

// ---------- Thank-you email (only if user provided email) ----------
$thankSent = false;

if ($email !== '') {
    $thankHtml = '
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Thanks for your feedback</title></head>
<body style="margin:0;padding:0;background:#0a0000;font-family:Arial,Helvetica,sans-serif;color:#fff4e8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#0a0000;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#140606;border:1px solid rgba(255,45,45,.35);border-radius:16px;overflow:hidden;">
<tr><td style="background:linear-gradient(90deg,#ff2d2d,#ff6a00,#ffd400);padding:26px 24px;text-align:center;">
<h1 style="margin:0;font-size:24px;font-weight:900;letter-spacing:1px;text-transform:uppercase;color:#1a0000;">🙏 Thank you for your feedback!</h1>
</td></tr>
<tr><td style="padding:28px 24px;">
<p style="margin:0 0 14px;font-size:16px;color:#fff4e8;">Hi ' . $safeName . ',</p>
<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#e2d5c8;">Thank you for taking the time to share your feedback with <strong style="color:#ffd400;">GameHub</strong>. Your input helps us make our games better for everyone.</p>
<div style="background:#1a0808;border:1px solid rgba(255,212,0,.25);border-radius:12px;padding:18px;margin:18px 0;">
<p style="margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#ffd400;">Your Submission</p>
<p style="margin:0 0 8px;font-size:14px;color:#c9a39a;"><strong style="color:#ff2d2d;">Type:</strong> ' . $safeType . '</p>
<p style="margin:0 0 8px;font-size:14px;color:#c9a39a;"><strong style="color:#ff2d2d;">Rating:</strong> ' . $starsHtml . '</p>
<div style="font-size:14px;line-height:1.6;color:#e2d5c8;white-space:pre-wrap;">' . $safeMessage . '</div>
</div>
<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#e2d5c8;">Our team reviews every feedback message. If you reported a bug or requested a feature, we will get back to you if we need more details.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
<tr><td align="center" style="border-radius:999px;background:linear-gradient(90deg,#ffd400,#ff6a00);">
<a href="https://gamehub.modulelabs.in/" style="display:inline-block;padding:14px 32px;font-size:14px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:#1a0000;text-decoration:none;border-radius:999px;">🎮 Keep Playing</a>
</td></tr></table>
<p style="margin:24px 0 0;font-size:14px;line-height:1.65;color:#c9a39a;">Best regards,<br><strong style="color:#ffd400;">The GameHub Team</strong><br><a href="https://gamehub.modulelabs.in/" style="color:#ffd400;text-decoration:none;">gamehub.modulelabs.in</a></p>
</td></tr>
<tr><td style="background:#0a0000;padding:16px 24px;text-align:center;font-size:12px;color:#9a6f66;border-top:1px solid rgba(255,45,45,.2);">© ' . date('Y') . ' GameHub · You are receiving this email because you submitted feedback on our website.<br><a href="https://gamehub.modulelabs.in/privacy-policy.html" style="color:#9a6f66;text-decoration:underline;">Privacy Policy</a> · <a href="https://gamehub.modulelabs.in/terms-of-service.html" style="color:#9a6f66;text-decoration:underline;">Terms</a></td></tr>
</table></td></tr></table></body></html>';

    $thankSent = sendemail([
        'sender'  => ['email' => $SENDER_EMAIL, 'name' => $SENDER_NAME],
        'email'   => $email,
        'name'    => $name !== '' ? $name : 'there',
        'subject' => 'Thanks for your feedback 🎮',
        'message' => $thankHtml,
        'tags'    => ['feedback-thankyou', 'gamehub'],
    ]);
}

if (!$adminSent && !$thankSent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Failed to send feedback. Please try again later.']);
    exit;
}

echo json_encode(['ok' => true]);