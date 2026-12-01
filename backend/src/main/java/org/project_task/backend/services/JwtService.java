package org.project_task.backend.services;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.project_task.backend.entities.Users;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.time.Instant;
import java.util.Date;

@Service
public class JwtService {
    private final SecretKey key;
    private final long expirationTime;
    private final long refreshExpirationTime;

    public JwtService(@Value("${jwt.secKey}") String base64Secret,
                      @Value("${jwt.expMS}") long expirationMs,
                      @Value("${jwt.expRMS}") long refreshExpirationTime) {
        this.key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(base64Secret));
        this.expirationTime = expirationMs;
        this.refreshExpirationTime = refreshExpirationTime;
    }

    public String generateAccessToken(Users user) {
        Instant now = Instant.now();
        return  Jwts.builder()
                .subject(user.getId().toString())
                .claim("type", "access")
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusMillis(expirationTime)))
                .signWith(key)
                .compact();
    }

    public String generateRefreshToken(Users user) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(user.getId().toString())
                .claim("type", "refresh")
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusMillis(refreshExpirationTime)))
                .signWith(key)
                .compact();
    }

    public Claims parse(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
    }

    public String extractUsername(String token) {
        return parse(token).getSubject();
    }

    public long extractId(String id) { return Long.parseLong(id); }

    public boolean isValid(String token, UserDetails user) {
        try {
            Claims c = parse(token);
            return c.getSubject().equals(user.getUsername()) && c.getExpiration().after(new Date());
        } catch (Exception e) {
            return false;
        }
    }
}
