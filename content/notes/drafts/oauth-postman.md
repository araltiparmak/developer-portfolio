---
title: Test the OAuth flow in Postman before you write the client
date: 2026-12-03
tags: Postman, OAuth
---

When a login fails inside your app, it can be the provider, the settings or your code. Postman takes your code out of the question.

## Quick setup

1. In the Authorization tab, choose OAuth 2.0 and the grant type Authorization Code with PKCE.
2. Enter the authorization URL, token URL, client ID and scopes.
3. Register Postman's callback URL with the provider, character for character.
4. Request a token, then use it in a call.

> A redirect error is nearly always one character: a trailing slash, or `http` for `https`.

## Worth knowing

Keep the client secret in a variable, and out of screenshots.
