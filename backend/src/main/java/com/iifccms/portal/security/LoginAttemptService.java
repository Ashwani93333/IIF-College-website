package com.iifccms.portal.security;

import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Lightweight in-memory brute-force protection for the administrative login.
 * After a small number of failed attempts an identifier is temporarily locked.
 */
@Service
public class LoginAttemptService {

    private static final int MAX_ATTEMPTS = 5;
    private static final Duration LOCK_DURATION = Duration.ofMinutes(15);

    private final Map<String, Attempt> attempts = new ConcurrentHashMap<>();

    public boolean isBlocked(String key) {
        Attempt attempt = attempts.get(key);
        if (attempt == null) {
            return false;
        }
        if (attempt.lockUntil > System.currentTimeMillis()) {
            return true;
        }
        // Lock expired; allow a fresh set of attempts.
        if (attempt.lockUntil != 0L) {
            attempts.remove(key);
        }
        return false;
    }

    public void recordFailure(String key) {
        long now = System.currentTimeMillis();
        attempts.compute(key, (k, attempt) -> {
            Attempt current = attempt;
            if (current == null || (current.lockUntil != 0L && current.lockUntil <= now)) {
                current = new Attempt();
            }
            current.failures++;
            if (current.failures >= MAX_ATTEMPTS) {
                current.lockUntil = now + LOCK_DURATION.toMillis();
                current.failures = 0;
            }
            return current;
        });
    }

    public void reset(String key) {
        attempts.remove(key);
    }

    private static final class Attempt {
        private int failures;
        private long lockUntil;
    }
}
