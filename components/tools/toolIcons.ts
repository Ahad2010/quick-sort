import {
  Binary,
  Braces,
  CaseSensitive,
  Clock,
  FileCode,
  FileImage,
  FileOutput,
  FileText,
  Image,
  Link as LinkIcon,
  Palette,
  QrCode,
  Ruler,
  ScanLine,
  ScanText,
  Sheet,
  Sparkles,
  Type,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Binary,
  Braces,
  CaseSensitive,
  Clock,
  FileCode,
  FileImage,
  FileOutput,
  FileText,
  Image,
  Link: LinkIcon,
  Palette,
  QrCode,
  Ruler,
  ScanLine,
  ScanText,
  Sheet,
  Sparkles,
  Type,
};

/** Looks up a tool's registry icon name as a real Lucide component. */
export function toolIcon(name: string): LucideIcon {
  return ICONS[name] ?? Image;
}
