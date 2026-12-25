import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-compressor",
  title: "Image Compressor: shrink JPG & WEBP - Quick Sort",
  metaDescription:
    "Shrink a picture as JPG or WEBP with a quality slider, and check the old and new size before you save it.",
  h1: "Image Compressor",
  intro: "Make a picture file lighter and see exactly how much you saved before you keep it.",
  quickAnswer: "Load a picture, choose JPG or WEBP, set the quality slider and press Compress. The page shows the old and new size side by side, so you can try another setting before saving. Width and height do not change. Everything runs in the browser and your picture is not uploaded.",
  screenshot: {
    "src": "/screenshots/image-compressor.png",
    "alt": "Image Compressor showing JPG output at 70 percent quality, 614 KB to 252 KB, 59 percent smaller",
    "width": 1344,
    "height": 692,
    "caption": "garden.jpg at the default 70%."
  },
  howTo: [
    "Add one image to the box.",
    "Set the output format and drag the slider between 10% and 95%.",
    "Press Compress, compare the two sizes, then hold to download."
  ],
  features: [
    "Starts at 70% quality.",
    "Reports the percentage saved after every run."
  ],
  limits: [
    "One picture at a time, up to 50 MB.",
    "The only outputs are JPG and WEBP, so a PNG cannot stay a PNG.",
    "Camera and location tags are not kept in the new file."
  ],
  comparisonTable: {
    "caption": "A 3024 x 2268 JPG of 614 KB, compressed",
    "columns": [
      "Quality",
      "Saved as JPG",
      "Saved as WEBP"
    ],
    "rows": [
      {
        "label": "90%",
        "values": [
          "565 KB",
          "317 KB"
        ]
      },
      {
        "label": "70%",
        "values": [
          "252 KB",
          "126 KB"
        ]
      },
      {
        "label": "50%",
        "values": [
          "176 KB",
          "95 KB"
        ]
      },
      {
        "label": "30%",
        "values": [
          "120 KB",
          "67 KB"
        ]
      }
    ]
  },
  guideSections: [
    {
      "heading": "Eight runs on one picture",
      "paragraphs": [
        "Our test picture is a drawn landscape with fine speckled texture and a smooth sky. The table lists what each setting produced. At every step WEBP came out at roughly half the JPG figure. Your photos will give different numbers, but the shape is typical of what to expect: the first drop from 90% saves a lot, later steps save less."
      ]
    },
    {
      "heading": "When the result is bigger than the original",
      "paragraphs": [
        "Compressing can backfire. We saved the same scene as a 186 KB WEBP and then exported it here as a JPG at 90%: the result was 457 KB. A file that has already been squeezed hard, or one in a more efficient format, has nothing left to give. If the percentage shows a gain in size, keep your original or lower the slider."
      ]
    },
    {
      "heading": "Hitting a size limit on a form",
      "paragraphs": [
        "Upload forms often state a maximum such as 200 KB. Start at 70%. If you are still over, switch to WEBP when the form accepts it, then step the slider down. If quality turns unacceptable before you get there, the picture has too many pixels for the limit; crop it with the [image editor](/image-editor/) and compress again."
      ]
    }
  ],
  faq: [
    {
      "question": "How low can the quality go before it shows?",
      "answer": "It depends on the picture. Skies, gradients and text edges show blockiness first, while busy textures hide it. Zoom to full size on those areas before you delete the original."
    },
    {
      "question": "Does compressing resize the image?",
      "answer": "No. Our 3024 by 2268 test stayed 3024 by 2268 at every setting. Only the amount of detail stored per pixel changes, so print dimensions are unaffected."
    },
    {
      "question": "Can I compress a PNG?",
      "answer": "You can load one, but it will leave as JPG or WEBP. Choose WEBP if the PNG has transparent areas you need, because JPG paints them white."
    },
    {
      "question": "Why are there only two output formats?",
      "answer": "Both accept a quality setting, which is what makes the slider work. PNG is lossless and would ignore it, so offering PNG here would give you a control that does nothing."
    },
    {
      "question": "What happens with an animated image?",
      "answer": "The picture is drawn once onto a canvas before saving, so expect a single still frame. Keep the original if the movement matters."
    }
  ],
  updated: "2026-12-25",
};

export default content;
