# Wraps the vault binary + tmate for the optional GH-Actions-SSH
# delivery path (see .github/workflows/provision.yml). NOT required to
# solve this challenge — the upload-site RCE already hands players the
# binary directly for fully offline exploitation (see README.md). This
# exists as the alternate "live shell" experience described in the
# architecture plan §4, for whoever wants to stand it up.
FROM ubuntu:24.04

RUN apt-get update && apt-get install -y --no-install-recommends \
    tmate openssh-client ca-certificates \
    && rm -rf /var/lib/apt/lists/*

RUN useradd -m -s /bin/bash player
COPY vault /home/player/vault
RUN chmod 755 /home/player/vault && chown player:player /home/player/vault

USER player
WORKDIR /home/player
CMD ["/bin/bash"]
