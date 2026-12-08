# Lumen Freight engineering policy

- Customer data is classified as confidential.
  Never copy production data into prompts, files
  or tickets. Use synthetic fixtures instead.
- All infrastructure changes go through pull
  requests and CI. No direct applies to prod.
- Report suspected secrets in code to #security
  and do not reproduce them in any output.
- Approved regions: eu-west-1, eu-central-1.
