import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

interface MaterialContentProps {
  title: string
  description: string
}

export const MaterialContent = ({
  title,
  description,
}: MaterialContentProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-6">
        <h3 className="text-xl font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors group-hover:decoration-primary">
          {title}
        </h3>
        <FontAwesomeIcon
          icon={faArrowUpRightFromSquare}
          className="text-primary"
        />
      </div>
      <p className="max-w-3xl leading-relaxed text-card-foreground/85">
        {description}
      </p>
    </div>
  )
}
