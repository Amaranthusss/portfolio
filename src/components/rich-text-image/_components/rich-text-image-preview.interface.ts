export interface RichTextImagePreviewProps {
  isOpen: boolean;
  imageUrl: string;
  imageAlt: string;
  imageCaption?: string;
  imageWidth: number;
  imageHeight: number;
  onClose: () => void;
}
