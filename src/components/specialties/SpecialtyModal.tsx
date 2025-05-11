
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

interface SpecialtyModalProps {
  title: string;
  children: ReactNode;
  imageSrc: string;
  triggerText?: string;
}

const SpecialtyModal = ({ title, children, imageSrc, triggerText = "Saiba mais" }: SpecialtyModalProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white">
          {triggerText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-mentalhealth-brown-600">{title}</DialogTitle>
          <DialogDescription>
            Conheça mais sobre esta especialidade
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-6 py-4">
          <div className="rounded-md overflow-hidden">
            <img src={imageSrc} alt={title} className="w-full h-auto object-cover" />
          </div>
          <div className="text-mentalhealth-brown-600/80 space-y-4">
            {children}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SpecialtyModal;
