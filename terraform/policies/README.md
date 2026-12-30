# HCP Terraform role split

Applied by hand, never by Terraform: these are the roles Terraform runs as, and the ceiling on the roles it manages.

| File | Goes on |
|---|---|
| `HCPTerraformPlanPolicy.json`, `trust/HCPTerraformPlanRole.json` | `HCPTerraformPlanRole` (new, read-only) |
| `HCPTerraformApplyPolicy.json`, `trust/HCPTerraformRole.json` | `HCPTerraformRole` (existing, apply only) |
| `ArcadeLabRoleBoundary.json` | Managed policy, the boundary on the three `ArcadeLab*Role` roles |

## Rollout

Run from this directory with an admin profile.

1. Create the boundary and the plan role. Nothing uses them yet.

   ```bash
   aws iam create-policy --policy-name ArcadeLabRoleBoundary --policy-document file://ArcadeLabRoleBoundary.json
   aws iam create-role --role-name HCPTerraformPlanRole --assume-role-policy-document file://trust/HCPTerraformPlanRole.json
   aws iam put-role-policy --role-name HCPTerraformPlanRole --policy-name HCPTerraformPlanPolicy --policy-document file://HCPTerraformPlanPolicy.json
   ```

2. In the HCP workspace `arcade-lab`, set `TFC_AWS_PLAN_ROLE_ARN` to the plan role and `TFC_AWS_APPLY_ROLE_ARN` to `HCPTerraformRole`. Start a plan-only run: it must succeed and show no changes.
3. Merge the `permissions_boundary` change. The plan must show three in-place role updates and nothing else. Apply it, then send a contact form message and run `Deploy Lambda`.
4. Narrow the apply role. Add the inline policy first, then detach the broad ones.

   ```bash
   aws iam put-role-policy --role-name HCPTerraformRole --policy-name HCPTerraformApplyPolicy --policy-document file://HCPTerraformApplyPolicy.json
   aws iam update-assume-role-policy --role-name HCPTerraformRole --policy-document file://trust/HCPTerraformRole.json
   for p in AmazonSSMFullAccess IAMFullAccess AmazonSESFullAccess AmazonS3FullAccess AWSLambda_FullAccess; do
     aws iam detach-role-policy --role-name HCPTerraformRole --policy-arn "arn:aws:iam::aws:policy/$p"
   done
   ```

5. Remove `TFC_AWS_RUN_ROLE_ARN` from the workspace.

To undo step 4, re-attach the five policies and restore `run_phase:*` in the trust policy. To undo step 3, remove the boundary from the roles with an admin profile, then revert the change.

## Left out on purpose

Terraform can no longer delete the Lambda, the SES identity or the OIDC providers. The GitHub provider is shared with `lambda-functions`. Those changes need an admin.
