package com.giginsurance.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/policies")
public class PolicyController {

    @GetMapping
    public ResponseEntity<String> getAllPolicies() {
        return ResponseEntity.ok("List of all active policies");
    }

    @PostMapping("/purchase")
    public ResponseEntity<String> purchasePolicy(@RequestBody Object policyRequest) {
        return ResponseEntity.ok("Policy purchased successfully");
    }
    
    @GetMapping("/{workerId}")
    public ResponseEntity<String> getWorkerPolicy(@PathVariable String workerId) {
        return ResponseEntity.ok("Policy details for worker " + workerId);
    }
}