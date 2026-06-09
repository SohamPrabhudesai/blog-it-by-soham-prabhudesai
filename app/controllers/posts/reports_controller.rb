# frozen_string_literal: true

class Posts::ReportsController < ApplicationController
  def create
    ReportsJob.perform_in(1.second, @current_user.id, params[:post_slug])
    head :accepted
  end

  def download
    unless @current_user.report.attached?
      render_error(t("not_found", entity: "report"), :not_found) and return
    end

    send_data @current_user.report.download, filename: pdf_file_name, content_type: "application/pdf"
  end

  private

    def report_path
      @_report_path ||= Rails.root.join("tmp/#{pdf_file_name}").to_s
    end

    def pdf_file_name
      "blogit_#{params[:post_slug]}.pdf"
    end
end
