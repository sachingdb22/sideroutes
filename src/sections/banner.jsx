import Image from "next/image";
import Link from "next/link";

export default function Banner() {
    return(
        <section className="banner">
            <Image src="/banner.jpg" alt="Banner Image" width={1512} height={484} className="banner_img" />
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="caption">Through the eyes 👀 of the locals</div>
                        <h1>Handcrafted Group & Private Tours in Barcelona, London, Rome & Paris</h1>
                    </div>
                    <div className="col col-40">
                        <div className="btn_group">
                            <Link href="/our-tours/" className="btn btn_primary">Book a Group Tour</Link>
                            <Link href="/our-tours/" className="btn btn_secondry">Book a Private Tour</Link>
                        </div>
                        <Image src="/rating.png" alt="ratings" width={541} height={85} className="img-fluid" />
                    </div>
                </div>
            </div>
        </section>
    )
}