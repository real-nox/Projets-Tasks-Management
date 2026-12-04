package org.project_task.backend.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jspecify.annotations.NonNull;
import org.project_task.backend.services.JwtService;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthFilter extends OncePerRequestFilter
{
    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    public JwtAuthFilter(JwtService jwtService, UserDetailsService userDetailsService) {
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, @NonNull HttpServletResponse response, @NonNull FilterChain filterChain) throws ServletException, IOException {
        String uri = request.getRequestURI();

        if (uri.startsWith("/api/auth/")) {
            filterChain.doFilter(request, response);
            return;
        }
        Cookie[] cookies = request.getCookies();
        String accessToken = "";

        if (cookies == null) {
            filterChain.doFilter(request, response);
            return;
        }

        for (Cookie cookie : cookies) {
            if ("ssid".equals(cookie.getName())) {
                accessToken = cookie.getValue();
                break;
            }
        }

       try {
           String username = jwtService.extractUsername(accessToken);

           System.out.println(username);
           if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
               UserDetails user = userDetailsService.loadUserByUsername(username);
               System.out.println(user);
               if (jwtService.isValid(accessToken, user)) {
                   var auth = new UsernamePasswordAuthenticationToken(
                           user, null, user.getAuthorities()
                   );
                   auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                   SecurityContextHolder.getContext().setAuthentication(auth);
               }
           }
       } catch (Exception e) {
           System.out.println(e.getMessage());
           SecurityContextHolder.clearContext();
       }

       filterChain.doFilter(request, response);
    }
}
