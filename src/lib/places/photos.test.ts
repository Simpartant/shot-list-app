import { expect, test } from "vitest";
import { parsePhotos } from "./photos";

const page = (index: number, url: string, artist: string) => ({
  index,
  title: `File:${index}.jpg`,
  imageinfo: [{ thumburl: url, descriptionurl: `https://commons.wikimedia.org/wiki/File:${index}.jpg`, extmetadata: { Artist: { value: artist }, LicenseShortName: { value: "CC BY-SA 4.0" } } }],
});

test("xếp theo độ liên quan, lấy chữ thuần cho tác giả, bỏ link lạ", () => {
  const photos = parsePhotos({
    query: {
      pages: {
        b: page(2, "https://upload.wikimedia.org/b.jpg", ""),
        a: page(1, "https://upload.wikimedia.org/a.jpg", '<a href="x">An <b>Nguyễn</b></a> &amp; B&#225;'),
        c: page(3, "javascript:alert(1)", "x"),
      },
    },
  });
  expect(photos.map((p) => [p.src.slice(-5), p.author])).toEqual([["a.jpg", "An Nguyễn & Bá"], ["b.jpg", "Không rõ tác giả"]]);
  expect(parsePhotos({})).toEqual([]);
});
