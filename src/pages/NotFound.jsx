import SeoHead from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] studio-obsidian text-white flex items-center justify-center py-16">
      <SeoHead
        title="404 - Page Not Found | Deyzora Infotech"
        description="The requested page could not be found on Deyzora Infotech."
        path="/404"
      />

      <Container className="text-center">
        <div className="flex flex-col items-center max-w-md mx-auto">
          <div className="text-7xl sm:text-8xl font-extrabold text-[#50E3C2] font-display tracking-tight mb-3">
            404
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 mb-8">
            The page you are looking for may have been moved or does not exist.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button to="/" variant="accent" size="md">
              Return Home
            </Button>
            <Button
              to="/services"
              variant="secondary"
              size="md"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              Explore Services
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
