// Free photos from Unsplash (unsplash.com/license). Swap for your own any time.
const u = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  hero: { src: u("photo-1775340965364-64be29c25f1c"), alt: "A dimly lit restaurant table with a single candle" },
  toast: { src: u("photo-1611765083444-a3ce30f1c885"), alt: "Two guests clinking glasses of red wine over dinner" },
  table: { src: u("photo-1574966739987-65e38db0f7ce"), alt: "Wine glasses set on a dining table" },
  guests: { src: u("photo-1528605248644-14dd04022da1"), alt: "Friends talking and eating around a table" },
  room: { src: u("photo-1775340965436-55ddbea71d8f"), alt: "A softly lit restaurant with tables set for dinner" },
  longTable: { src: u("photo-1562050344-f7ad946cee35"), alt: "A long dining table set with white plates, candles and glass bottles" },
};
