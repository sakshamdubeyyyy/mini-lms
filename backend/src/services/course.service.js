import prisma from "../config/database.js";
import { ApiError } from "../utils/api-error.js";

const courseInclude = {
  instructor: {
    select: {
      id: true,
      name: true,
    },
  },

  _count: {
    select: {
      lessons: true,
      quizzes: true,
      enrollments: true,
    },
  },
};

const courseDetailsInclude = {
  ...courseInclude,

  lessons: {
    select: {
      id: true,
      title: true,
      description: true,
      orderIndex: true,
    },

    orderBy: {
      orderIndex: "asc",
    },
  },
};

export const createCourse = async (data, instructorId) => {
  const course = await prisma.course.create({
    data: {
      ...data,
      instructorId,
      status: "DRAFT",
    },

    include: courseInclude,
  });

  return course;
};

export const getCourses = async (filters, isAdmin = false) => {
  const {
    search,
    category,
    level,
    status,
    page = 1,
    limit = 12,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = filters;

  const skip = (page - 1) * limit;

  const where = {};

  if (!isAdmin) {
    where.status = "PUBLISHED";
  } else if (status) {
    where.status = status;
  }

  if (search) {
    where.OR = [
      {
        title: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        description: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        shortDescription: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  if (category) {
    where.category = {
      equals: category,
      mode: "insensitive",
    };
  }

  if (level) {
    where.level = level;
  }

  const [courses, total] = await prisma.$transaction([
    prisma.course.findMany({
      where,
      skip,
      take: limit,

      orderBy: [
        {
          [sortBy]: sortOrder,
        },
        {
          id: "asc",
        },
      ],

      include: courseInclude,
    }),

    prisma.course.count({
      where,
    }),
  ]);

  return {
    courses,

    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  };
};

export const getCourseById = async (id, isAdmin = false) => {
  const course = await prisma.course.findFirst({
    where: {
      id,

      ...(!isAdmin && {
        status: "PUBLISHED",
      }),
    },

    include: courseDetailsInclude,
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  return course;
};

export const updateCourse = async (id, data) => {
  const existingCourse = await getCourseById(id, true);

  if (existingCourse.status === "ARCHIVED") {
    throw new ApiError(409, "Restore the archived course before editing");
  }

  const result = await prisma.course.updateMany({
    where: {
      id,
      status: {
        not: "ARCHIVED",
      },
    },

    data,
  });

  if (result.count === 0) {
    throw new ApiError(409, "Course status has changed");
  }

  return getCourseById(id, true);
};

export const publishCourse = async (id) => {
  const course = await getCourseById(id, true);

  if (course.status !== "DRAFT") {
    throw new ApiError(409, "Only draft courses can be published");
  }

  if (
    !course.title?.trim() ||
    !course.description?.trim() ||
    !course.category?.trim()
  ) {
    throw new ApiError(
      400,
      "Complete the required course details before publishing",
    );
  }

  const result = await prisma.course.updateMany({
    where: {
      id,
      status: "DRAFT",
      updatedAt: course.updatedAt,
    },

    data: {
      status: "PUBLISHED",
      publishedAt: new Date(),
      archivedAt: null,
    },
  });

  if (result.count === 0) {
    throw new ApiError(409, "Course has changed. Please try again");
  }

  return getCourseById(id, true);
};

export const unpublishCourse = async (id) => {
  await getCourseById(id, true);

  const result = await prisma.course.updateMany({
    where: {
      id,
      status: "PUBLISHED",
    },

    data: {
      status: "DRAFT",
    },
  });

  if (result.count === 0) {
    throw new ApiError(409, "Only published courses can be unpublished");
  }

  return getCourseById(id, true);
};

export const archiveCourse = async (id) => {
  await getCourseById(id, true);

  const result = await prisma.course.updateMany({
    where: {
      id,
      status: {
        not: "ARCHIVED",
      },
    },

    data: {
      status: "ARCHIVED",
      archivedAt: new Date(),
    },
  });

  if (result.count === 0) {
    throw new ApiError(409, "Course is already archived");
  }

  return getCourseById(id, true);
};

export const restoreCourse = async (id) => {
  await getCourseById(id, true);

  const result = await prisma.course.updateMany({
    where: {
      id,
      status: "ARCHIVED",
    },

    data: {
      status: "DRAFT",
      archivedAt: null,
    },
  });

  if (result.count === 0) {
    throw new ApiError(409, "Only archived courses can be restored");
  }

  return getCourseById(id, true);
};

export const getCategories = async (isAdmin = false) => {
  const categories = await prisma.course.findMany({
    where: isAdmin
      ? {}
      : {
          status: "PUBLISHED",
        },

    select: {
      category: true,
    },

    distinct: ["category"],

    orderBy: {
      category: "asc",
    },
  });

  return categories.map((item) => item.category);
};

export const getCourseStats = async () => {
  const groupedCourses = await prisma.course.groupBy({
    by: ["status"],

    _count: {
      _all: true,
    },
  });

  const stats = {
    total: 0,
    published: 0,
    draft: 0,
    archived: 0,
  };

  for (const group of groupedCourses) {
    const count = group._count._all;

    stats.total += count;
    stats[group.status.toLowerCase()] = count;
  }

  return stats;
};
