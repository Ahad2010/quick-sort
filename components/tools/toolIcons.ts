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
  Ruler,
  ScanText,
  Sheet,
  Sparkles,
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
  Ruler,
  ScanText,
  Sheet,
  Sparkles,
};

/** Looks up a tool's registry icon name as a real Lucide component. */
export function toolIcon(name: string): LucideIcon {
  return ICONS[name] ?? Image;
}
