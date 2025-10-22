import Hero from '../components/Hero';
import CountdownTimer from '../components/CountdownTimer';
import Footer from '../components/Footer';
import WeddingInfo from '../components/WeddingInfo';
import RSVP from '../components/RSVP';
import Gallery from '../components/Gallery';
import Musicplayer from '../components/MusicPlayer';
import { useWedding } from '../context/WeddingContext';


const WeddingWebsite: React.FC = () => {
    const { loading } = useWedding();

    if (loading) {
        return
        <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-tan-50 to bg-sage-50'>
            <div className='text-center'>
                <div className='animate-spin rounded-full h-16 w-16 border-b-4 border-forest-700 mx-auto mb-4'>
                    <p className='text-forest-800 text-xl font-serif'>Loading ...</p>
                </div>
            </div>
        </div>
    }
    return (
        <div className='min-h-screen'>
            <Hero />
            <CountdownTimer />
            <WeddingInfo />
            <Gallery />
            <RSVP />
            <Footer />
            <Musicplayer />
        </div>
    );
}

export default WeddingWebsite;