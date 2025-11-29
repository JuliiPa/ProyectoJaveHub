import { MessageCircle, Users } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface ForumCardProps {
  id: number
  title: string
  description: string
  subject: string
  author: string
  messageCount: number
  participantCount: number
  lastActivity: string
  tags?: string[]
}

export function ForumCard({
  id,
  title,
  description,
  subject,
  author,
  messageCount,
  participantCount,
  lastActivity,
  tags,
}: ForumCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader className="pb-3">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground text-lg line-clamp-2">{title}</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{subject}</span>
            <span className="text-xs text-muted-foreground">por {author}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>

        {tags && tags.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {tags.map((tag) => (
              <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              <span>{messageCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{participantCount}</span>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">{lastActivity}</span>
        </div>
      </CardContent>
    </Card>
  )
}
