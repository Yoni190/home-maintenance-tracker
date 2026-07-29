using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HomeMaintenanceApi.Migrations
{
    /// <inheritdoc />
    public partial class AddCategoryMaintenanceItemRelation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "category_id",
                table: "maintenance_items",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "ix_maintenance_items_category_id",
                table: "maintenance_items",
                column: "category_id");

            migrationBuilder.AddForeignKey(
                name: "fk_maintenance_items_categories_category_id",
                table: "maintenance_items",
                column: "category_id",
                principalTable: "categories",
                principalColumn: "id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_maintenance_items_categories_category_id",
                table: "maintenance_items");

            migrationBuilder.DropIndex(
                name: "ix_maintenance_items_category_id",
                table: "maintenance_items");

            migrationBuilder.DropColumn(
                name: "category_id",
                table: "maintenance_items");
        }
    }
}
