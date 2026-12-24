import { promises as fs } from "fs";
import path from "path";
import type { ContactMessage, SiteContent } from "./types";
import seed from "../../data/content.json";

const dataPath = path.join(process.cwd(), "data", "content.json");
const messagesPath = path.join(process.cwd(), "data", "messages.json");

export async function getContent(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(dataPath, "utf-8");
    return JSON.parse(raw) as SiteContent;
  } catch {
    return seed as unknown as SiteContent;
  }
}

export async function saveContent(content: SiteContent): Promise<void> {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  await fs.writeFile(dataPath, JSON.stringify(content, null, 2), "utf-8");
}

export async function getMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(messagesPath, "utf-8");
    return JSON.parse(raw) as ContactMessage[];
  } catch {
    return [];
  }
}

export async function saveMessages(messages: ContactMessage[]): Promise<void> {
  await fs.mkdir(path.dirname(messagesPath), { recursive: true });
  await fs.writeFile(messagesPath, JSON.stringify(messages, null, 2), "utf-8");
}
