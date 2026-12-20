package com.skillgap.service;

import com.skillgap.entity.AppUser;
import com.skillgap.repository.AppUserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import java.util.NoSuchElementException;

@Service
public class CurrentUserService {
    private final AppUserRepository users;
    public CurrentUserService(AppUserRepository users) { this.users = users; }
    public AppUser get(Authentication authentication) {
        return users.findByEmailIgnoreCase(authentication.getName()).orElseThrow(() -> new NoSuchElementException("Account not found"));
    }
}