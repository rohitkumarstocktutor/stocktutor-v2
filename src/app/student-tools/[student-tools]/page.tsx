"use client"
import BookList from "@/app/Components/Studenttools/Books/BookList"
import Footerr from "@/app/Components/Studenttools/Footer/Footer"
import NewHero from "@/app/Components/Studenttools/Hero/NewHero"
import VideoGrid from "@/app/Components/Studenttools/VideoGrid/VideoGrid"
import { getStudentToolsBySlug } from "@/app/services/Student.tools.service"
import { Button } from "@mui/material"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Page(param: any) {
    const { 'student-tools': studentToolsId } = param.params || {}
    const [tools, setTools] = useState(studentToolsId)
    const [studenttools, setStudenttools] = useState<any>(null)
    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        const fetchDataBySlug = async () => {
            try {
                const response = await getStudentToolsBySlug(tools)

                if (response.data.status) {
                    setStudenttools(response.data)
                } else {
                    setNotFound(true)
                }
            } catch (error) {
                console.error('Error fetching student tools data:', error)
                setNotFound(true)
            }
        }
        fetchDataBySlug()
    }, [tools])


    if (notFound) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <h1>Page Not Found</h1>
                <Link href="/" passHref>
                    <Button style={{ marginTop: '20px' }}>Back To Home</Button>
                </Link>
            </div>
        )
    }

    if (!studenttools) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <h1>Loading...</h1>
            </div>
        )
    }

    return (
        <div>
            <NewHero title={studenttools.data.title} tutor={studenttools.data.teacher} />
            <VideoGrid videos={studenttools.data.videoLinks} />
            <BookList studyMaterials={studenttools.data.studyMaterials} />
            <Footerr />
        </div>
    )
}
