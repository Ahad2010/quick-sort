import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-to-ico",
  title: "Image to ICO Converter - Free Favicon Maker | Quick Sort",
  metaDescription:
    "Turn a PNG, JPG or WEBP image into a real multi-size ICO favicon, free, in your browser. Up to 3 files, 50 MB each. Nothing is uploaded.",
  h1: "Image to ICO Converter",
  intro:
    "Turn any image into a proper .ico file with the sizes browsers and Windows expect, ready to use as a favicon or app icon.",
  quickAnswer:
    "Drop a PNG, JPG or WEBP image into the box above, then press Convert. Your browser builds a real ICO file holding three sizes - 16x16, 32x32 and 48x48 pixels - generated from your image, so it works as a favicon and as a Windows icon. Nothing is uploaded, and you can convert up to 3 images at once.",
  howTo: [
    "Add your image. Drag a PNG, JPG or WEBP file into the box, or choose it with the Select images button.",
    "Press Convert to ICO. Your browser builds the three icon sizes and packs them into one ICO file.",
    "Download the .ico file and upload it as your site's favicon.ico, or use it as a Windows app icon.",
  ],
  features: [
    "Builds a real multi-size ICO file - 16x16, 32x32 and 48x48 pixels - not just one size renamed.",
    "Runs fully in your browser - your image is never uploaded anywhere.",
    "Works with PNG, JPG and WEBP source images.",
    "Converts up to 3 images at once, each up to 50 MB.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "Each size is a plain square crop of your image resized down - a square source image with your logo centred works best.",
    "Animated ICO files (used for some cursors) are not supported - only still icons.",
  ],
  guideSections: [
    {
      heading: "How this image to ICO converter works",
      paragraphs: [
        "Add your PNG, JPG or WEBP image by dragging it into the drop zone or clicking to browse your device - both work the same way, and the file is checked against its real content before conversion starts. Once you press Convert, your browser resizes it to three standard icon sizes - 16x16, 32x32 and 48x48 pixels - and packs all three into a single, genuine ICO container file, written by hand to match the real ICO format, entirely on your own device. Nothing is uploaded to a server at any point in the process.",
      ],
    },
    {
      heading: "Why an ICO file holds more than one size",
      paragraphs: [
        "A favicon shows up in many places at once: a browser tab, a bookmarks bar, a mobile home-screen shortcut, a Windows taskbar and desktop icon. Each of those wants a different pixel size, and the ICO format exists specifically to bundle several sizes into one file so the right one is picked automatically by whatever is displaying it. A single-size image forced into an .ico extension looks blurry or cropped wherever a different size is actually expected - this tool avoids that problem entirely by generating all three sizes for real, rather than just renaming one image.",
      ],
    },
    {
      heading: "Getting the best result from your source image",
      paragraphs: [
        "ICO icons work best from a square image with the logo or mark centred, since each size is a plain resize of the original - a wide banner or a photo with important detail near the edges will lose that detail once shrunk down to 16x16 pixels. Simple shapes and bold colours, like a logo mark rather than fine text or a thin outline, stay recognisable even at the smallest size, while detailed text tends to blur into an unreadable smudge once shrunk that far.",
      ],
    },
    {
      heading: "Using the ICO file you download",
      paragraphs: [
        "For a website favicon, rename the downloaded file to favicon.ico and place it in your site's root folder, or point a <link rel=\"icon\"> tag at it from your page's head section. For a Windows application or shortcut icon, right-click the shortcut, open Properties, and choose Change Icon to select the file from where it was downloaded. Both uses rely on the exact same multi-size ICO file this tool produces, with nothing extra to configure. Most content management systems and site builders also accept the file directly through their own favicon upload field, with no renaming needed at all.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a small business has a square logo saved as a PNG and needs a proper favicon.ico for its new website, plus an icon for a Windows desktop shortcut to the same site. Instead of hunting for separate icon-generator software or guessing at sizes, dropping that one PNG into this tool and converting it produces a single ICO file that covers both needs at once, with the three standard sizes already built in and ready to use immediately.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a PNG, JPG or WEBP image, or that it's over the 50 MB limit for a single file. If the icon looks cropped or off-centre at small sizes, try a source image that's already square, so each of the three generated sizes keeps the full logo centred rather than cutting off its edges during the resize.",
      ],
    },
  ],
  faq: [
    {
      question: "What sizes does the ICO file include?",
      answer:
        "Three sizes in one file: 16x16, 32x32 and 48x48 pixels. Browsers, Windows and other apps pick whichever size fits where the icon is shown, so one file covers every common use.",
    },
    {
      question: "What image formats can I upload?",
      answer:
        "PNG, JPG and WEBP all work as the source image. The tool checks the real file content, not just its name, before converting it, so a mislabelled or corrupted file is caught early with a clear message.",
    },
    {
      question: "Is this a real ICO file, or just a renamed PNG?",
      answer:
        "A real ICO file. It is built with a proper ICO container holding three separately generated, correctly sized images inside it, not a single picture with its file extension simply changed to .ico.",
    },
    {
      question: "How do I use the ICO file as my website's favicon?",
      answer:
        "Download it, rename it to favicon.ico, and place it in your site's root folder, or reference it directly with a link rel=\"icon\" tag inside your page's head section, which also works even if the file keeps a different name.",
    },
    {
      question: "Can I convert several images into ICO files at once?",
      answer:
        "Yes, up to 3 images per batch, each up to 50 MB. Convert them together and download a ZIP holding every ICO file, or run the tool again for more.",
    },
    {
      question: "Is my image uploaded to a server?",
      answer:
        "No. The whole conversion, including building the ICO file itself, happens in your own browser tab on your device. Your image is never sent anywhere else, before, during or after the conversion.",
    },
  ],
};

export default content;
