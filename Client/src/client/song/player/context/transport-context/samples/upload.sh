#!/usr/bin/env bash
#
# Put the samples from build-piano.sh or build-samples.sh under
# kinetic-light/<folder>/ in the bucket this unit's service reads
# (GOOGLE_STORAGE_BUCKET_ID), which serves them at /files/<folder>/. Run
# from a machine signed in to the project with gcloud.
#
#   bash upload.sh <build folder> <folder> <bucket>
#
# The samples are cached for a year, so a changed sample needs a new name.
set -euo pipefail

USAGE="Usage: bash upload.sh <build folder> <folder> <bucket>"
BUILD="${1:?$USAGE}"
KIND="${2:?$USAGE}"
BUCKET="${3:?$USAGE}"
PREFIX="kinetic-light/$KIND"

echo "Uploading to gs://$BUCKET/$PREFIX/ …"
gcloud storage cp \
  --content-type=audio/mp4 \
  --cache-control='public, max-age=31536000, immutable' \
  "$BUILD"/*.m4a "gs://$BUCKET/$PREFIX/"
gcloud storage cp \
  --content-type=text/markdown \
  "$BUILD/LICENSE.md" "gs://$BUCKET/$PREFIX/LICENSE.md"

echo "Done: gs://$BUCKET/$PREFIX/"
