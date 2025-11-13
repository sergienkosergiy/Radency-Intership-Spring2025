using FluentValidation;

namespace EventManagement.API.Validators
{
    // Minimal placeholder validator to satisfy build during migrations.
    public class RegisterDtoValidator : AbstractValidator<object>
    {
        public RegisterDtoValidator()
        {
            // Intentionally empty - real validation lives elsewhere.
        }
    }
}
