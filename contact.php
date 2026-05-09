<?php
// Set header to return JSON response for the AJAX call
header('Content-Type: application/json');

// Check if it's a POST request
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // 1. Sanitize and assign input values
    $name = htmlspecialchars(strip_tags(trim($_POST["name"] ?? '')));
    $email = filter_var(trim($_POST["email"] ?? ''), FILTER_SANITIZE_EMAIL);
    $service_interest = htmlspecialchars(strip_tags(trim($_POST["service-interest"] ?? '')));
    $message = htmlspecialchars(strip_tags(trim($_POST["message"] ?? '')));

    // 2. Validate inputs
    if (empty($name) || empty($email) || empty($message)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Please fill out all required fields."]);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Please enter a valid corporate email address."]);
        exit;
    }

    // 3. Configuration
    // IMPORTANT: Change this to your actual receiving email address
    $recipient = "youremail@yourdomain.com"; 
    
    $subject = "New Compliance Audit Request from $name";

    // 4. Construct the email body
    $email_content = "You have received a new consultation request from your website.\n\n";
    $email_content .= "Name: $name\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Primary Compliance Area: $service_interest\n\n";
    $email_content .= "Project Scope / Brief:\n$message\n";

    // 5. Construct email headers
    // Using the user's email in "Reply-To" ensures you can just hit "Reply" in your inbox.
    // For Hostinger, the "From" header often needs to be an email address actually created on your hosting plan (e.g., info@yourdomain.com)
    $email_headers = "From: noreply@yourdomain.com\r\n"; // Change this to an email on your Hostinger account
    $email_headers .= "Reply-To: $email\r\n";
    $email_headers .= "Content-type: text/plain; charset=UTF-8\r\n";
    $email_headers .= "X-Mailer: PHP/" . phpversion();

    // 6. Send the email
    if (mail($recipient, $subject, $email_content, $email_headers)) {
        // Success
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Your audit request has been successfully submitted. We will be in touch shortly."]);
    } else {
        // Mail delivery failed
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Oops! Something went wrong on the server and we couldn't send your message."]);
    }

} else {
    // Not a POST request
    http_response_code(403);
    echo json_encode(["status" => "error", "message" => "There was a problem with your submission, please try again."]);
}
?>
