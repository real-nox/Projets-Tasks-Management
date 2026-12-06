package org.project_task.backend.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailSenderService {

    @Value("${email.senderEmail}")
    private String senderEmail;
    @Value("${email.title}")
    private String senderName;

    @Autowired
    private JavaMailSender javaMailSender;

    public void setSenderEmail(String receiverEmail, String content) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(senderEmail);
            message.setTo(receiverEmail);
            message.setSubject(senderName);
            message.setText(content);

            javaMailSender.send(message);

        } catch (Exception e) {
            System.out.println("EmailSenderService setSenderEmail " + e.getMessage());
            e.printStackTrace();
        }
    }
}
