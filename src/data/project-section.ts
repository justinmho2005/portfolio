export type ProjectSection = {
  title: string;
  text: string;
  screenshots?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
    focusLeft?: boolean;
    cropTaskbar?: boolean;
  }[];
};
