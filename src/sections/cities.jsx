import Image from "next/image";
import Link from "next/link";

export default function Cities() {
    return(
        <section className="cities">
            <div className="headingwrap">
                <h2>Explore the cities</h2>
                <p>walking tours in Rome, food in Barcelona, history with a twist in London. Small groups, no fluff. Just a genuinely fun way to see a city.</p>
            </div>
            <div className="cities_grid">
                <div className="city">
                    <img src="/rome.jpg" alt="city1" />
                    <div className="content">
                        <h3>Rome</h3>
                        <Link href="/locations/rome/" className="link">Explore</Link>
                    </div>
                </div>
                <div className="city">
                    <img src="/barcelona.jpg" alt="city2" />
                    <div className="content">
                        <h3>Barcelona</h3>
                        <Link href="/locations/barcelona/" className="link">Explore</Link>
                    </div>
                </div>
                <div className="city">
                    <img src="/paris.jpg" alt="city3" />
                    <div className="content">
                        <h3>Paris</h3>
                        <Link href="/locations/paris/" className="link">Explore</Link>
                    </div>
                </div>
                <div className="city">
                    <img src="/london.jpg" alt="city4" />
                    <div className="content">
                        <h3>London</h3>
                        <Link href="/locations/london/" className="link">Explore</Link>
                    </div>
                </div>
                <div className="city">
                    <img src="/amsterdam.jpg" alt="city5" />
                    <div className="content">
                        <h3>Amsterdam</h3>
                        <Link href="/locations/amsterdam/" className="link">Explore</Link>
                    </div>
                </div>
            </div>              
        </section>
    )
}