export type ProjectSection = {
  title: string;
  text: string;
  subsection?: boolean;
  example?: string;
  diagram?: {
    source: string;
    paths: { label: string; detail: string }[];
    result: string;
    caption: string;
  };
  screenshots?: {
    lead?: boolean;
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
    focusLeft?: boolean;
    cropTaskbar?: boolean;
  }[];
};
