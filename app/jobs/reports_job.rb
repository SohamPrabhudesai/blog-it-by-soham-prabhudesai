# frozen_string_literal: true

class ReportsJob
  include Sidekiq::Job

  def perform(user_id, slug)
    broadcast(user_id, 25)

    post = Post.find_by!(slug:)

    html_report = ApplicationController.render(
      assigns: {
        post:
      },
      template: "posts/report/download",
      layout: "pdf"
    )

    broadcast(user_id, 50)

    pdf_report =
      WickedPdf.new.pdf_from_string(html_report)

    user = User.find(user_id)

    broadcast(user_id, 75)

    user.report.purge if user.report.attached?

    user.report.attach(
      io: StringIO.new(pdf_report),
      filename: "report.pdf",
      content_type: "application/pdf"
    )

    broadcast(user_id, 100)
  end

  private

    def broadcast(user_id, progress)
      ActionCable.server.broadcast(user_id.to_s, { progress: })
    end
end
