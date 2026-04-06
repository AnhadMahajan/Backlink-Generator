type NylasStatePayload = {
  workspaceId: string;
  provider: string;
};

export function encodeNylasState(payload: NylasStatePayload) {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

export function decodeNylasState(value: string) {
  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as NylasStatePayload;
  } catch {
    return null;
  }
}
