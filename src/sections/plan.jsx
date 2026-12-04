import Link from "next/link";
import Image from "next/image";
export default function Plan(){
    return(
        <section className="plan">
            <div className="container">
                <div className="headingwrap">
                    <h2>Private Tour or<br />Custom Travel?</h2>
                    <p>Two ways to go just-your-group.<br />Here’s the difference.</p>
                </div>
                <div className="grid grid-3">
                    <div className="card" style={{"background" : "url(/plan-bg.jpg)", "color": "white", "marginRight": "10px" }}>
                        <h2>Not sure<br />which one fits?</h2>
                        <p>Message us and a real person will point you the right way.</p>
                        <Link href="https://wa.me/+34931234567/" target="_blank" className="btn whatsapp">
                            <Image src="/whatsapp.svg" alt="WhatsaApp" width={25} height={25} /> WhatsApp us
                        </Link>
                    </div>
                    <div className="card" style={{"background": "#EBE5CA"}}>
                        <div className="tag">VIP</div>
                        <span>Private Tour</span>
                        <h2>One of our tours,<br />just for you</h2>
                        <ul>
                            <li>The same set itinerary</li>
                            <li>Assigned to your date</li>
                            <li>Instant booking via Bókun</li>
                            <li>Fixed price per group</li>
                        </ul>
                        <Link href="" className="btn btn_primary">Book A Private Tour</Link>
                    </div>
                    <div className="card" style={{"background": "var(--btn)", "color": "white"}}>
                        <div className="tag">Most Personal</div>
                        <span>Custom Travel</span>
                        <h2>A day built around you:<br />your interests, your pace</h2>
                        <ul>
                            <li>Shaped by your interests</li>
                            <li>Matched to you</li>
                            <li>Date first, then a quick quiz</li>
                            <li>3h, 4h or full day</li>
                        </ul>
                        <Link href="" className="btn btn_secondry">Plan My Custom Day</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}