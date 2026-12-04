import Image from "next/image";
import Link from "next/link";

export default function Footer(){
    return(
        <>
        <section className="cta">
            <div className="container">
                <div className="row align-center">
                    <div className="col">
                    </div>
                    <div className="col col-25">
                        <div className="headingwrap">
                            <h2>Something just for your group?</h2>
                        </div>
                    </div>
                    <div className="col">
                        <p>From a family trip to a team get-together, start with the people you’re bringing.</p>
                    </div>
                    <div className="col">
                        <Link href="#" className="btn btn_secondry">Explore Private Experiences</Link>
                    </div>
                </div>
            </div>
        </section>
        <footer>
            <div className="container">
                <div className="row">
                    <div className="col col-25">
                        <h4>Talk To A Human</h4>
                        <Link href="https://wa.me/+34931234567/" target="_blank" className="btn"><Image src="/whatsapp.svg" alt="WhatsaApp" width={25} height={25} /> WhatsApp us</Link>
                        <Link href="mailto:bookings@sideroutes.com" className="links">bookings@sideroutes.com</Link>
                        <Link href="tel:+34931234567" className="links">+34 931 234 567</Link>
                    </div>
                    <div className="col">
                        <h4>Cities</h4>
                        <ul className="menu">
                            <li>
                                <Link href="#">London</Link>
                            </li>
                            <li>
                                <Link href="#">Barcelona</Link>
                            </li>
                            <li>
                                <Link href="#">Rome</Link>
                            </li>
                            <li>
                                <Link href="#">Paris</Link>
                            </li>
                            <li>
                                <Link href="#">Amsterdam</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="col">
                        <h4>Tours</h4>
                        <ul className="menu">
                            <li>
                                <Link href="#">Pub Tours</Link>
                            </li>
                            <li>
                                <Link href="#">Dark History</Link>
                            </li>
                            <li>
                                <Link href="#">Food Tours</Link>
                            </li>
                            <li>
                                <Link href="#">Team Building</Link>
                            </li>
                            <li>
                                <Link href="#">Gift Cards</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="col">
                        <h4>Company</h4>
                        <ul className="menu">
                            <li>
                                <Link href="#">Our Story</Link>
                            </li>
                            <li>
                                <Link href="#">Our Guides</Link>
                            </li>
                            <li>
                                <Link href="#">Trevel Guides</Link>
                            </li>
                            <li>
                                <Link href="#">FAQ's</Link>
                            </li>
                            <li>
                                <Link href="#">Work With Us</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="col">
                        <h4>Help</h4>
                        <ul className="menu">
                            <li>
                                <Link href="#">Manage Booking</Link>
                            </li>
                            <li>
                                <Link href="#">Cancellation Policy</Link>
                            </li>
                            <li>
                                <Link href="#">Terms</Link>
                            </li>
                            <li>
                                <Link href="#">Privacy</Link>
                            </li>
                            <li>
                                <Link href="#">Gift Cards</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="col">
                        <h4>Barcelona</h4>
                        <p>Carrer dels Escudellers,<br />3108002 Barcelona, Spain</p>
                        <h4>London</h4>
                        <p>128 City Road,<br />London EC1V 2NX UK</p>
                    </div>
                </div>
                <div className="row align-center mt-5">
                    <div className="col">
                        <Image src="/logo.svg" alt="Logo" width={420} height={78} />
                    </div>
                    <div className="col">
                        <ul className="social">
                            <li>
                                <Link href="">Instagram</Link>
                            </li>
                            <li>
                                <Link href="">Facebook</Link>
                            </li>
                            <li>
                                <Link href="">Youtube</Link>
                            </li>
                        </ul>
                        <ul className="ratings">
                            <li>
                                <Link href=""><i className="icon-star"></i> 4,9 Google</Link>
                            </li>
                            <li>
                                <Link href=""><i className="icon-star"></i>Tripadvisor</Link>
                            </li>
                            <li>
                                <Link href=""><i className="icon-star"></i> GetYourGuide</Link>
                            </li>
                            <li>
                                <Link href=""><i className="icon-star"></i> Viator</Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <hr />
                <div className="copyright">
                    <p>2026 Side Routes. All rights reserved.</p>
                    <Image src="/cards.svg" alt="Payment Cards" width={287} height={22} />
                    <p>Developed by Create Circus.</p>
                </div>
            </div>
        </footer>
        </>
    );
}