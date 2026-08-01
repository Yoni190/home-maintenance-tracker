import { useEffect } from "react";

const PageTitle = ({ title }) => {
    useEffect(() => {
        document.title = `${title} | Home Maintenance Tracker`;
    }, [title]);

    return null;
};

export default PageTitle;