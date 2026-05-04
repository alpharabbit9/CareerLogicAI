import Resume from "./resume.model.js";

export const createResumeService = async (
  userId,
  resumeData
) => {
  const resume = await Resume.create({
    userId,
    ...resumeData,
  });

  return resume;
};

export const getUserResumesService = async (
  userId
) => {
  const resumes = await Resume.find({
    userId,
  }).sort({
    updatedAt: -1,
  });

  return resumes;
};

export const getSingleResumeService = async (
  userId,
  resumeId
) => {
  const resume = await Resume.findOne({
    _id: resumeId,
    userId,
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  return resume;
};

export const updateResumeService = async (
  userId,
  resumeId,
  updateData
) => {
  const updatedResume =
    await Resume.findOneAndUpdate(
      {
        _id: resumeId,
        userId,
      },
      updateData,
      {
        new: true,
      }
    );

  if (!updatedResume) {
    throw new Error("Resume not found");
  }

  return updatedResume;
};

export const deleteResumeService = async (
  userId,
  resumeId
) => {
  const deletedResume =
    await Resume.findOneAndDelete({
      _id: resumeId,
      userId,
    });

  if (!deletedResume) {
    throw new Error("Resume not found");
  }

  return deletedResume;
};

export const updateSummaryService = async (
  userId,
  resumeId,
  summary
) => {
  const updatedResume =
    await Resume.findOneAndUpdate(
      {
        _id: resumeId,
        userId,
      },
      {
        summary,
      },
      {
        new: true,
      }
    );

  if (!updatedResume) {
    throw new Error("Resume not found");
  }

  return updatedResume;
};

export const addSkillService = async (
  userId,
  resumeId,
  skill
) => {
  const updatedResume =
    await Resume.findOneAndUpdate(
      {
        _id: resumeId,
        userId,
      },
      {
        $push: {
          skills: skill,
        },
      },
      {
        new: true,
      }
    );

  if (!updatedResume) {
    throw new Error("Resume not found");
  }

  return updatedResume;
};


export const addExperienceService = async (
  userId,
  resumeId,
  experienceData
) => {
  const updatedResume =
    await Resume.findOneAndUpdate(
      {
        _id: resumeId,
        userId,
      },
      {
        $push: {
          experience: experienceData,
        },
      },
      {
        new: true,
      }
    );

  if (!updatedResume) {
    throw new Error("Resume not found");
  }

  return updatedResume;
};


export const updateExperienceService =
  async (
    userId,
    resumeId,
    experienceId,
    updateData
  ) => {
    const resume =
      await Resume.findOne({
        _id: resumeId,
        userId,
      });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const experience =
      resume.experience.id(experienceId);

    if (!experience) {
      throw new Error("Experience not found");
    }

    Object.assign(
      experience,
      updateData
    );

    await resume.save();

    return resume;
  };


  export const deleteExperienceService =
  async (
    userId,
    resumeId,
    experienceId
  ) => {
    const resume =
      await Resume.findOne({
        _id: resumeId,
        userId,
      });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const experience =
      resume.experience.id(experienceId);

    if (!experience) {
      throw new Error("Experience not found");
    }

    experience.deleteOne();

    await resume.save();

    return resume;
  };