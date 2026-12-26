import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "heic-to-jpg",
  title: "HEIC to JPG: free, in your browser - Quick Sort",
  metaDescription:
    "Turn iPhone HEIC photos into JPG files that Windows and upload forms accept. Three per batch, converted on your own device.",
  h1: "HEIC to JPG Converter",
  intro: "Turn iPhone HEIC photos into JPGs that Windows, Android and upload forms will accept.",
  quickAnswer: "Put up to three iPhone HEIC photos in the box, press Convert, then hold the download button. Each comes back as a JPG with the same pixel dimensions. The decoding happens on your own computer or phone, so the pictures are not sent to us. The first conversion also loads the decoder, which is a sizeable script.",
  screenshot: {
    "src": "/screenshots/heic-to-jpg.png",
    "alt": "HEIC to JPG result: garden.jpg, 2214 KB to 681 KB, with a hold to download button",
    "width": 1344,
    "height": 524,
    "caption": "Result for our 3024 x 2268 test picture."
  },
  howTo: [
    "Drop your .heic or .heif photos on the box (three at most in one go).",
    "Press Convert and wait for the size line to appear beside each name.",
    "Hold the download button for one photo, or take them all as a ZIP."
  ],
  features: [
    "Output quality is fixed at 92, with no settings to choose.",
    "Width and height stay as they were in the HEIC."
  ],
  limits: [
    "50 MB is the ceiling for each photo.",
    "A HEIC that holds several images, such as a burst, produces just one JPG.",
    "Camera details, capture time and GPS position are not carried into the JPG."
  ],
  comparisonTable: {
    "caption": "Sizes from our two test files",
    "columns": [
      "Picture",
      "HEIC",
      "JPG"
    ],
    "rows": [
      {
        "label": "Drawn landscape, 3024 x 2268",
        "values": [
          "2214 KB",
          "681 KB"
        ]
      },
      {
        "label": "libheif sample, 1280 x 854",
        "values": [
          "701 KB",
          "454 KB"
        ]
      }
    ]
  },
  guideSections: [
    {
      "heading": "What happened to two test files",
      "paragraphs": [
        "We converted a drawn landscape that we encoded as HEIC ourselves, and the example photo that ships with the libheif project. Both JPGs came out smaller than the originals, which surprises people who have read that HEIC is always the more compact of the two. It usually is at equal quality, but the result depends on how the original was saved and what is in the picture, so treat our numbers as two data points, not a rule."
      ]
    },
    {
      "heading": "What your JPG no longer knows",
      "paragraphs": [
        "A HEIC from a phone normally records the camera, the moment it was taken and often where. We added camera and date tags to a test file and converted it: the JPG had none. That is handy before posting a photo publicly and unhelpful if your photo library sorts by capture date. In the second case, keep the HEIC as your archive copy and use the JPG only for sending."
      ]
    },
    {
      "heading": "Making the iPhone shoot JPG instead",
      "paragraphs": [
        "If you convert the same kind of photo every week, change the source. On the iPhone open Settings, then Camera, then Formats, and pick Most Compatible. New shots are saved as JPG from then on. Existing HEIC photos stay as they are, so you would still convert those here."
      ]
    },
    {
      "heading": "Who does the decoding",
      "paragraphs": [
        "Most browsers cannot open HEIC on their own. This page uses heic2any, which contains the libheif and libde265 libraries; their licences are listed on our [licenses page](/licenses/). A JPG that someone renamed to .heic is refused with a message saying it could not be read as HEIC."
      ]
    }
  ],
  faq: [
    {
      "question": "Why does Windows refuse to open my iPhone picture?",
      "answer": "Windows needs extra codecs before its own apps can read HEIC, and plenty of upload forms reject the format outright. A JPG avoids both problems, which is why converting is usually quicker than installing anything."
    },
    {
      "question": "Is the converted photo smaller or larger?",
      "answer": "It can go either way. Our two test photos shrank, from 2214 KB to 681 KB and from 701 KB to 454 KB, but a highly efficient HEIC with fine detail could easily come out bigger as a JPG."
    },
    {
      "question": "Will I still see where the photo was taken?",
      "answer": "No. The location and other camera tags stay behind in the HEIC file. If you need them, keep the original and treat the JPG as a copy made for sharing or uploading."
    },
    {
      "question": "Can I get a PNG rather than a JPG?",
      "answer": "Yes, through [HEIC to PNG](/heic-to-png/). PNG adds no further compression loss, at the cost of a much larger file, so it suits photos you plan to retouch more than photos you plan to email."
    },
    {
      "question": "Why was my file rejected?",
      "answer": "The message under the file name tells you. The common cases are a picture that only has a .heic name but is something else inside, a damaged download, or a file over the 50 MB ceiling."
    }
  ],
  updated: "2026-12-25",
};

export default content;
