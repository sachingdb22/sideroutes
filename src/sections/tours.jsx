import Image from "next/image";
import Link from "next/link";
export default function Tours() {
    return(
        <section className="tours">
          <div className="headingwrap">
            <div className="caption">Start with an experience</div>
            <h2>Find your next great day.</h2>
            <p>Browse food, history and local stories. Pick a city to find your tour.</p>
          </div>
          <div className="tours_filter">
            <div className="wrapper">
                <button className="active">Best Sellers</button>
                <button>London</button>
                <button>Barcelona</button>
                <button>Rome</button>
                <button>Paris</button>
                <button>Amsterdam</button>
            </div>            
          </div>
          <div className="tours_grid">
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/jack-the-ripper-tour-group-historic-london-church-lantern.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                    <span className="tag">Top Rated</span>
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3>
                        <Link href="">
                        Jack the Ripper Tour: Whitechapel Murders & Dark Secrets
                        </Link>
                    </h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price">€22</span></div>                 
                    </div>                
                </div>         
            </div>
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/Pub-Tour-Shoot-scaled-1.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3><Link href="">London Pubs & Historic Taverns Small Group Tour</Link></h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price">€25</span></div>                 
                    </div>                
                </div>         
            </div>
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/Changing-of-the-Guard-Walking-Tour.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3><Link href="">London Changing of The Guard Walking Tour</Link></h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price"><strike>€30</strike> €20</span></div>                 
                    </div>                
                </div>         
            </div>
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/Beefeater-Tower-of-London.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3><Link href="">Tower of London Opening Ceremony & Royal London</Link></h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price">€110</span></div>                 
                    </div>                
                </div>         
            </div>
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/Beefeater-Tower-of-London.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3><Link href="">Tower of London Opening Ceremony & Royal London</Link></h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price">€110</span></div>                 
                    </div>                
                </div>         
            </div>
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/Changing-of-the-Guard-Walking-Tour.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3><Link href="">London Changing of The Guard Walking Tour</Link></h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price"><strike>€30</strike> €20</span></div>                 
                    </div>                
                </div>         
            </div>
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/Pub-Tour-Shoot-scaled-1.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3><Link href="">London Pubs & Historic Taverns Small Group Tour</Link></h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price">€25</span></div>                 
                    </div>                
                </div>         
            </div>
            <div className="tour_card">
                <Link href="">
                    <Image
                        src="https://sideroutes.com/wp-content/uploads/2026/04/jack-the-ripper-tour-group-historic-london-church-lantern.webp"
                        alt="Tour 1"
                        width={540}
                        height={360}
                        className="img-fluid"
                    />
                </Link>              
                <div className="content">
                    <p>London</p> 
                    <h3>
                        <Link href="">
                        Jack the Ripper Tour: Whitechapel Murders & Dark Secrets
                        </Link>
                    </h3>
                    <ul className="info">
                        <li><i className="icon-clock"></i> 2hrs</li>
                    </ul>
                    <div className="meta">
                    <div className="avg_rating"><span>4.9</span> <i className="icon-star"></i>(179)</div>
                    <div>From <span className="price">€22</span></div>                 
                    </div>                
                </div>         
            </div>
          </div>
          <Link href="/our-tours/" className="btn btn_primary">All Group Tours</Link>
      </section>
    );
}