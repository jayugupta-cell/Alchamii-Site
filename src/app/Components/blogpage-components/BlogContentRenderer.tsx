import type { BlogHeroSectionData } from "@/types/blog"
import BlogHeroSection from "./BlogHeroSection";

type Props = {
    sections: (
    | BlogHeroSectionData
    )[];
        
    
}


export default function BlogContentRender({ sections} : Props){
    return (
        <>
        {sections.map((section)=>{
            switch (section._type) {
                case 'blogHeroSection' :
                    return (
                        <BlogHeroSection
                        key={section._key}
                        {...section}/>
                    )
            }
        })}
        </>
    )
}