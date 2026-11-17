import Image from "next/image";
import Link from "next/link";

export default function Footer(){
    return(
        <>
        <section className="cta">
            <div className="container">
                <div className="row align-end">
                    <div className="col">
                        <div className="headingwrap">
                            <h2>Ready to take the<br />side routes?</h2>
                        </div>
                    </div>
                    <div className="col">
                        <div className="btn-group">
                            <Link href="#" className="btn btn_primary">Book a group tour</Link>
                            <Link href="#" className="btn btn_alt">Private Tour</Link>
                            <Link href="#" className="btn btn_alt">Custom Travel</Link>
                        </div>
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
                <div className="row mt-5">
                    <div className="col">
                        <Image src="/logo-footer.svg" alt="Logo" width={420} height={78} />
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