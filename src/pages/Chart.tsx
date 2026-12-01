import { useTranslation } from "react-i18next"
import { useGetMembersQuery } from "../services/api";

export default function Chart() {
    const {t} = useTranslation();
    const {data} = useGetMembersQuery();
    console.log(data)
    return <h1> {t('home.title')} </h1>
}