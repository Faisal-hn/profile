---
company: Tracxn
location: Bangalore, India
role: Senior Software Engineer
promoted: November 2026
previousRole: Software Engineer
start: November 2023
end: Present
summary: "OAuth for AI assistants, enterprise SSO, payments and high-availability databases."
tech: Java, Spring Boot, Spring Security, Spring Authorization Server, MySQL, Percona XtraDB Cluster, ProxySQL, Redis, Kafka, Zoho, OAuth2/OIDC, SAML, MCP
order: 1
---

- Helped build the MCP authorization flow that connects AI assistants such as Claude and Perplexity to Tracxn's data, including client registration and newer MCP security rules.
- Built a centralized OAuth2 authorization server that issues encrypted tokens for all microservices, replacing separate login handling in each one.
- Integrated single sign-on with 12+ identity providers, including Google, Microsoft and Okta, over OIDC and SAML. Enterprise onboarding friction fell by about 25%.
- Designed a configurable login framework with passwords, email codes, two-factor authentication, passkeys and enterprise SSO, with policies at user and group level.
- Eliminated cold starts that slowed APIs to 30 seconds after each deploy, and cut load on a 2-core auth instance from about 80 to about 3.
- Built a Stripe and Razorpay payment platform with automated reconciliation, reducing payment errors by about 98%.
- Reduced payment API latency from 15 seconds to 2 and database load by about 70% through query optimization.
- Led the migration from a single MySQL server to a three-node Percona cluster behind ProxySQL, with about 99.9% availability.
- Automated invoicing through Zoho and Kafka, with safeguards against duplicate invoices.
