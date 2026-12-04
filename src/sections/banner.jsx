import Image from "next/image";
import Link from "next/link";

export default function Banner() {
    return(
        <section className="banner">
            <Image src="/banner-2.jpg" alt="Banner Image" fill className="banner_img" />
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="caption">Take the side routes</div>
                        <h1>The city is better with a local.</h1>
                        <p>Food, stories and unexpected corners.<br />Find a group tour, or make the experience your own.</p>
                        <div className="btn_group">
                            <Link href="/our-tours/" className="btn btn_primary">Explore Group Tour</Link>
                            <Link href="/our-tours/" className="btn btn_alt">Make it Private</Link>
                        </div>
                        <form
                            className="tour_search"
                            action="/tours/"
                            method="GET"
                        >
                            {/* Destination */}
                            <div className="field">
                                <label htmlFor="destination">
                                    Where are you going?
                                </label>

                                <select id="destination" name="destination" defaultValue="barcelona" required>
                                    <option value="" disabled>Select destination</option>
                                    <option value="barcelona">Barcelona</option>
                                    <option value="london">London</option>
                                    <option value="paris">Paris</option>
                                    <option value="rome">Rome</option>
                                    <option value="mexico">Mexico City</option>
                                    <option value="amsterdam">Amsterdam</option>
                                </select>
                            </div>

                            {/* Date */}
                            <div className="field">
                                <div className="label_wrap">
                                    <label htmlFor="tour-date">When?</label>
                                    <span>Optional</span>
                                </div>
                                <input type="date" id="tour-date" name="date" />
                            </div>
                            <div className="field">
                                <label htmlFor="tour-type">Tour Type</label>
                                <select id="tour-type" name="type" defaultValue="group">
                                    <option value="group">Group Tour</option>
                                    <option value="private">Private Tour</option>
                                </select>
                            </div>
                            <div className="submit_wrap">
                                <button type="submit">Find My Tour <span aria-hidden="true">›</span></button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}