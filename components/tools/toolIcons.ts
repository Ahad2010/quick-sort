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
  Layers,
  Minimize2,
  Ruler,
  ScanLine,
  Scissors,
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
  Layers,
  Link: LinkIcon,
  Minimize2,
  Palette,
  QrCode,
  Ruler,
  ScanLine,
  Scissors,
  ScanText,
  Sheet,
  Sparkles,
  Type,
};

/** Looks up a tool's registry icon name as a real Lucide component. */
export function toolIcon(name: string): LucideIcon {
  return ICONS[name] ?? Image;
}
