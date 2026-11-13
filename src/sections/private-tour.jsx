import Image from "next/image";
import Link from "next/link";

export default function PrivateTour() {
    return(
        <section className="private_tour">
            <div className="container">
                <div className="row">
                    <div className="col col-40">
                        <div className="headingwrap">
                            <h2>Our best tours,<br />just for your group.</h2>
                            <p>Same set itinerary, your own guide and your own pace. Booked instantly, priced per group.</p>
                        </div>
                        <Link href="/private-tours/" className="btn btn_primary">Explore Private Tours</Link>
                        <div className="grid grid-2 gap-4 mt-5">
                            <div className="iconbox">
                                <Image src="/family.svg" alt="families" width={40} height={40} />
                                <div className="content">
                                    <h4>Families & friends</h4>
                                </div>
                            </div>
                            <div className="iconbox">
                                <Image src="/team.svg" alt="families" width={40} height={40} />
                                <div className="content">
                                    <h4>Teams & corporate</h4>
                                </div>
                            </div>
                            <div className="iconbox">
                                <Image src="/shore-excursion.svg" alt="families" width={40} height={40} />
                                <div className="content">
                                    <h4>Shore excursions</h4>
                                </div>
                            </div>
                            <div className="iconbox">
                                <Image src="/occasions.svg" alt="families" width={40} height={40} />
                                <div className="content">
                                    <h4>Special occasions</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="imageGroup">
                            <Image src="/n1.jpg" alt="n1" width={258} height={327} />
                            <Image src="/n2.jpg" alt="n2" width={340} height={471} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}