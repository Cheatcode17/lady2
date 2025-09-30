
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { X, Heart, Users, Smile, Star } from 'lucide-react';

interface GalleryProps {
  title?: string;
  description?: string;
  className?: string;
}

const Gallery = ({ title = "Event Gallery", description = "Moments of joy and hope from our events", className = "" }: GalleryProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Using placeholder images that represent hope and joy
  const galleryImages = [
    {
      id: 1,
      url: "/gallery/wa1.jpg",
      alt: "Children's therapy session",
      caption: "Spreading Love"
    },
    {
      id: 2,
      url: "/gallery/wa2.jpg",
      alt: "Peaceful outdoor space",
      caption: "Nothing is too small"
    },

    {
      id: 1,
      url: "/gallery/wa1.jpg",
      alt: "Children's therapy session",
      caption: "Everyone deserves love"
    },

    {
      id: 3,
      url: "/gallery/wa3.jpg",
      alt: "Growth and hope",
      caption: "Excursion to the zoo"
    },
   ];

  return (
    <section className={`py-12 lg:py-20 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {/* Mobile Gallery - Stack Layout */}
        <div className="md:hidden space-y-6">
          {galleryImages.map((image) => (
            <Card key={image.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-48 object-cover cursor-pointer"
                    onClick={() => setSelectedImage(image.url)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <p className="text-white p-4 text-sm font-medium">
                      {image.caption}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Desktop Gallery - Carousel Layout */}
        <div className="hidden md:block">
          <Carousel className="w-full max-w-6xl mx-auto">
            <CarouselContent className="-ml-2 md:-ml-4">
              {galleryImages.map((image) => (
                <CarouselItem key={image.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                    <CardContent className="p-0">
                      <div className="relative group">
                        <img
                          src={image.url}
                          alt={image.alt}
                          className="w-full h-64 lg:h-72 object-cover cursor-pointer"
                          onClick={() => setSelectedImage(image.url)}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                          <div className="p-6 text-white">
                            <p className="font-medium mb-2">{image.caption}</p>
                            <div className="flex items-center space-x-2 text-sm">
                              <Heart className="h-4 w-4 fill-current" />
                              <span>Spreading hope</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden lg:flex" />
            <CarouselNext className="hidden lg:flex" />
          </Carousel>
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full">
              <Button
                variant="outline"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-white/10 backdrop-blur-sm hover:bg-white/20"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-4 w-4" />
              </Button>
              <img
                src={selectedImage}
                alt="Gallery image"
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
            </div>
          </div>
        )}

        {/* Gallery Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="hope-gradient-subtle rounded-lg p-6">
            <Users className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">50+</div>
            <div className="text-sm text-muted-foreground">Children Served</div>
          </div>
          <div className="hope-gradient-subtle rounded-lg p-6">
            <Heart className="h-8 w-8 text-primary mx-auto mb-2 fill-current" />
            <div className="text-2xl font-bold text-foreground">25+</div>
            <div className="text-sm text-muted-foreground">Events Hosted</div>
          </div>
          <div className="hope-gradient-subtle rounded-lg p-6">
            <Smile className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">100+</div>
            <div className="text-sm text-muted-foreground">Smiles Created</div>
          </div>
          <div className="hope-gradient-subtle rounded-lg p-6">
            <Star className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">15+</div>
            <div className="text-sm text-muted-foreground">Success Stories</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
