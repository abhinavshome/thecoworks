import LeadModel from "../models/lead.model.js";
import { createLeadSendEmail } from "../../../utils/sendEmail.js";

class LeadService {
  async createLead({ p_id, name, email, phone }) {
    try {
      const lead = new LeadModel({ p_id, name, email, phone });
      const saved = await lead.save();

      if (email) {
        // ✅ Call sendEmail utility
        await createLeadSendEmail({
          to: email,
          subject: "We’ve Received Your Enquiry ✅",
          html: `
            <p style="font-size: 16px; color: #555;">
              Thank you for your interest in TheCoworks!
            </p>
            <p style="font-size: 16px; color: #555;">
              We have received your enquiry, and one of our workspace experts will contact you shortly with the best office options tailored to your needs.
            </p>
            <p style="font-size: 16px; color: #555;">
              <b>Enquiry details</b><br/>
              <b>Name:</b> ${name}<br/>
              <b>Email:</b> ${email}<br/>
              <b>Number:</b> ${phone}<br/>
            </p>
            <p style="font-size: 16px; color: #555;">
              Find your next office space with TheCoworks and enjoy an exclusive joining bonus of up to ₹50,000.*
            </p>
            <p style="font-size: 16px; color: #555;">
              Regards,<br/>
              Sumit Vats<br/>
              Founder<br/>
              thecoworks.com
            </p>
          `,
        });
      }

      return {
        success: true,
        message: "Lead submitted successfully!",
        data: saved,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  async getLeads(page = 1, limit = 10, search = "") {
    try {
      const skip = (page - 1) * limit;
      const query = search ? { name: { $regex: search, $options: "i" } } : {};
      const [data, total] = await Promise.all([
        LeadModel.find(query)
          .populate("p_id", "title slug city")
          .skip(skip)
          .limit(limit)
          .sort({ createdAt: -1 }),
        LeadModel.countDocuments(query),
      ]);
      return {
        success: true,
        data,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  async updateLeadStatus(id) {
    try {
      const lead = await LeadModel.findById(id);
      if (!lead) return { success: false, message: "Lead not found!" };
      lead.status = lead.status === 1 ? 0 : 1;
      const updated = await lead.save();
      return { success: true, message: "Lead status updated", data: updated };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }
}

export default new LeadService();
