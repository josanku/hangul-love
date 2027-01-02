export const postPath = (id: string) => `/totlliz/p/${id}`;

/** Posts we put up ourselves, so that the first visitors see what the page is for. They carry a mark and come after everyone else's. */
const EXAMPLES = ["L8bfphYG", "atsB4Y8v", "JYyTppWd", "dvSq4YgS", "FkBBhRDQ", "dLyH4YfX"];
export const isExample = (id: string) => EXAMPLES.includes(id);
