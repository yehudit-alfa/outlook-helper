param(
    [string]$to,
    [string]$subject,
    [string]$body,
    [string]$attachment
)

$Outlook = New-Object -ComObject Outlook.Application
$mail = $Outlook.CreateItem(0)

$mail.To = $to
$mail.Subject = $subject

$body = $body -replace '%0A', "`r`n"
$mail.Body = $body

if ($attachment -and (Test-Path $attachment)) {
    $mail.Attachments.Add($attachment)
}

$mail.Display()
