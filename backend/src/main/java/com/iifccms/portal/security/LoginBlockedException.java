package com.iifccms.portal.security;

/**
 * Thrown when an account has exceeded the permitted number of failed sign-in
 * attempts and is temporarily locked out.
 */
public class LoginBlockedException extends RuntimeException {

    public LoginBlockedException(String message) {
        super(message);
    }
}
