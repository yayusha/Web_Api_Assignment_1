class Notification {
  public send(): void {
    console.log("Sending a notification.");
  }
}

class EmailNotification extends Notification {
  public send(): void {
    console.log("Sending an email notification.");
  }
}

class SMSNotification extends Notification {
  public send(): void {
    console.log("Sending an SMS notification.");
  }
}

new EmailNotification().send();
new SMSNotification().send();