const SETTINGS = {
  pageNumberLayerName: "PageNumber",
  startNumber: 1,
};

function isPageFrame(node) {
  return (
    node.type === "FRAME" &&
    node.parent &&
    (node.parent.type === "PAGE" || node.parent.type === "SECTION")
  );
}

function sortFrames(frames) {
  return frames.sort((a, b) => {
    if (Math.abs(a.y - b.y) < 5) {
      return a.x - b.x;
    }
    return a.y - b.y;
  });
}

async function getOrCreatePageNumberNode(frame) {
  let textNode = frame.findOne(
    (node) => node.type === "TEXT" && node.name === SETTINGS.pageNumberLayerName
  );

  if (textNode) return textNode;

  const font = { family: "Inter", style: "Regular" };
  await figma.loadFontAsync(font);

  textNode = figma.createText();
  textNode.name = SETTINGS.pageNumberLayerName;
  textNode.fontName = font;
  textNode.characters = "1";

  frame.appendChild(textNode);
  return textNode;
}

async function run() {
  const frames = sortFrames(figma.currentPage.findAll(isPageFrame));

  let pageNumber = SETTINGS.startNumber;
  let updated = 0;

  for (const frame of frames) {
    const textNode = await getOrCreatePageNumberNode(frame);
    await figma.loadFontAsync(textNode.fontName);
    textNode.characters = pageNumber.toString();
    pageNumber++;
    updated++;
  }

  figma.closePlugin(`Updated ${updated} page numbers`);
}

run().catch((error) => {
  figma.closePlugin(`Plugin failed: ${error instanceof Error ? error.message : String(error)}`);
});
