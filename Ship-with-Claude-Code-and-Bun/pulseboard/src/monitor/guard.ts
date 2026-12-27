import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";
import { HttpError } from "../http";

const forbidden = new BlockList();
for (const [network, bits] of [
  ["0.0.0.0", 8], // this network
  ["10.0.0.0", 8], // private
  ["100.64.0.0", 10], // shared by providers
  ["127.0.0.0", 8], // this computer
  ["169.254.0.0", 16], // link-local, cloud metadata
  ["172.16.0.0", 12], // private
  ["192.0.0.0", 24], // reserved
  ["192.168.0.0", 16], // private
  ["198.18.0.0", 15], // test networks
  ["224.0.0.0", 3], // multicast and reserved
] as const) {
  forbidden.addSubnet(network, bits, "ipv4");
}
// In IPv6 we accept only the global range
const globalV6 = new BlockList();
globalV6.addSubnet("2000::", 3, "ipv6");
const embedded = new BlockList();
embedded.addSubnet("2002::", 16, "ipv6"); // carries an IPv4
embedded.addSubnet("2001::", 32, "ipv6"); // carries an IPv4

export function isPublicAddress(
  address: string,
): boolean {
  const version = isIP(address);
  if (version === 4)
    return !forbidden.check(address, "ipv4");
  if (version === 6) {
    return (
      globalV6.check(address, "ipv6") &&
      !embedded.check(address, "ipv6")
    );
  }
  return false;
}

export type Resolve = (host: string) => Promise<string[]>;

const askDns: Resolve = async (host) => {
  const answers = await lookup(host, { all: true });
  return answers.map((answer) => answer.address);
};

/** Throws if the URL leads to a private network */
export function createUrlGuard(
  resolve: Resolve = askDns,
) {
  return async (url: string): Promise<void> => {
    const host = new URL(url).hostname.replace(
      /^\[|\]$/g,
      "",
    );
    let addresses: string[];
    try {
      addresses = isIP(host)
        ? [host]
        : await resolve(host);
    } catch {
      throw new HttpError(422, "url: unknown host name");
    }
    if (
      addresses.length === 0 ||
      !addresses.every(isPublicAddress)
    ) {
      throw new HttpError(
        422,
        "url: is not a public address",
      );
    }
  };
}
