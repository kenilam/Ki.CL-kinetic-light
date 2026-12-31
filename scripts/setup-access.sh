#!/usr/bin/env bash
# One-off setup for a new unit: its database user and the secret that holds the connection string,
# and the two GitHub secrets the workflows read. Nothing secret is printed.
#
#   scripts/setup-access.sh database      # the Atlas role and user, and the Secret Manager secret
#   scripts/setup-access.sh release-key   # a new deploy key, and RELEASE_DEPLOY_KEY on the GitHub repo
#   scripts/setup-access.sh pr-token      # PR_TOKEN on the GitHub repo, pasted
#
# Needs atlas, gcloud and gh, each signed in as the owner.
set -euo pipefail

REPO=kenilam/Ki.CL-kinetic-light
ROLE=kicl-kinetic-light
USERNAME=ki-cl-kinetic-light
SECRET=mongodb-atlas-uri-kinetic-light
COLLECTION=kinetic_light_readings
CLUSTER=ki-cl
# Another unit's secret, read only for the cluster's host name.
HOST_FROM=mongodb-atlas-uri-color-swatches

database() {
  local privileges=()
  for action in FIND INSERT UPDATE REMOVE CREATE_COLLECTION CREATE_INDEX LIST_INDEXES; do
    for name in dev test production; do
      privileges+=("${action}@${name}.${COLLECTION}")
    done
  done

  atlas customDbRoles create "$ROLE" --privilege "$(IFS=,; echo "${privileges[*]}")" > /dev/null
  echo "role $ROLE"

  local password
  password=$(openssl rand -hex 24)
  atlas dbusers create --username "$USERNAME" --password "$password" --role "$ROLE@admin" --scope "$CLUSTER" > /dev/null
  echo "user $USERNAME"

  local host
  host=$(gcloud secrets versions access latest --secret="$HOST_FROM" | sed -E 's#^mongodb\+srv://[^@]+@([^/?]+).*#\1#')

  printf 'mongodb+srv://%s:%s@%s/?retryWrites=true&w=majority&appName=%s' "$USERNAME" "$password" "$host" "$USERNAME" |
    gcloud secrets create "$SECRET" --replication-policy=automatic --data-file=- > /dev/null
  echo "secret $SECRET"
}

release_key() {
  local folder
  folder=$(mktemp -d)
  trap 'rm -rf "$folder"' EXIT
  ssh-keygen -q -t ed25519 -N '' -C release -f "$folder/release"
  gh repo deploy-key add "$folder/release.pub" --repo "$REPO" --title release --allow-write
  gh secret set RELEASE_DEPLOY_KEY --repo "$REPO" < "$folder/release"
  echo "secret RELEASE_DEPLOY_KEY"
}

# GitHub never gives a stored secret back, so the token is pasted: a fine-grained token of the
# owner's with pull requests: write on this repo. gh asks for it and doesn't show it.
pr_token() {
  gh secret set PR_TOKEN --repo "$REPO"
  echo "secret PR_TOKEN"
}

case "${1:-}" in
  database) database ;;
  release-key) release_key ;;
  pr-token) pr_token ;;
  *) echo "usage: $0 database|release-key|pr-token" >&2; exit 1 ;;
esac
