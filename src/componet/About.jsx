import React from "react";
import { useParams } from "react-router-dom";
import Aboutdata from "./Aboutdata";

export default function About() {
    const { id } = useParams();

    const movieAbout = Aboutdata.find(
        (item) => item.id === Number(id)
    );

    if (!movieAbout) {
        return <h2>About data not found</h2>;
    }

    return (
        <div className="container-1 mt-4">
            <div className="w-60">
                <h1>{movieAbout.title}</h1>
                <p>{movieAbout.paragraph}</p>
            </div>

        </div>
    );
}